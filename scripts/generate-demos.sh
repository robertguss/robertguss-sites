#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WORK_DIR="/tmp/rg-demos"

rm -rf "$WORK_DIR/acme_academy.db" "$WORK_DIR/dana-out"
mkdir -p "$WORK_DIR/dana-out" "$ROOT/apps/keel/public/demos" "$ROOT/apps/dana/public/demos"

python3 - "$WORK_DIR" <<'PY'
import csv
import math
import os
import random
import sqlite3
import sys

work_dir = sys.argv[1]
rng = random.Random(42)

# 1. Synthetic Acme Academy SQLite DB for mapkeel & statkeel
db_path = os.path.join(work_dir, "acme_academy.db")
conn = sqlite3.connect(db_path)
cur = conn.cursor()
cur.executescript("""
CREATE TABLE instructors (
  instructor_id INTEGER PRIMARY KEY,
  handle TEXT NOT NULL,
  department TEXT NOT NULL,
  rank TEXT NOT NULL
);

CREATE TABLE courses (
  course_id INTEGER PRIMARY KEY,
  code TEXT NOT NULL,
  department TEXT NOT NULL,
  credits INTEGER NOT NULL,
  capacity INTEGER NOT NULL,
  instructor_id INTEGER NOT NULL
);

CREATE TABLE students (
  student_id INTEGER PRIMARY KEY,
  cohort TEXT NOT NULL,
  campus TEXT NOT NULL,
  advisor_id INTEGER NOT NULL,
  credits_earned INTEGER NOT NULL,
  gpa REAL NOT NULL
);

CREATE TABLE enrollments (
  enrollment_id INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(student_id),
  course_id INTEGER NOT NULL REFERENCES courses(course_id),
  term TEXT NOT NULL,
  midterm_score REAL,
  final_score REAL,
  attendance_pct REAL NOT NULL,
  completed INTEGER NOT NULL
);
""")

depts = ["CS", "DATA", "MATH", "STAT"]
ranks = ["Assistant", "Associate", "Professor", "Lecturer"]
instructors = [
    (i, f"instructor_{i:02d}", depts[(i - 1) % len(depts)], ranks[(i - 1) % len(ranks)])
    for i in range(1, 9)
]
cur.executemany("INSERT INTO instructors VALUES (?, ?, ?, ?)", instructors)

courses = [
    (1, "CS-101", "CS", 4, 120, 1),
    (2, "CS-240", "CS", 4, 80, 5),
    (3, "DATA-210", "DATA", 3, 90, 2),
    (4, "DATA-350", "DATA", 4, 60, 6),
    (5, "MATH-150", "MATH", 4, 140, 3),
    (6, "MATH-260", "MATH", 3, 75, 7),
    (7, "STAT-220", "STAT", 3, 100, 4),
    (8, "STAT-410", "STAT", 4, 45, 8),
]
cur.executemany("INSERT INTO courses VALUES (?, ?, ?, ?, ?, ?)", courses)

cohorts = ["2024-Fall", "2025-Spring", "2025-Fall", "2026-Spring"]
campuses = ["North", "South", "Online"]
students = []
for sid in range(1, 241):
    cohort = cohorts[sid % len(cohorts)]
    campus = campuses[sid % len(campuses)]
    advisor_id = ((sid - 1) % 8) + 1
    credits = rng.randint(12, 118)
    gpa = round(min(4.0, max(1.6, rng.gauss(3.15, 0.48))), 2)
    students.append((sid, cohort, campus, advisor_id, credits, gpa))
cur.executemany("INSERT INTO students VALUES (?, ?, ?, ?, ?, ?)", students)

terms = ["2025-Spring", "2025-Fall", "2026-Spring"]
enrollments = []
eid = 1
for sid in range(1, 241):
    chosen = rng.sample(range(1, 9), 3)
    for cid in chosen:
        term = terms[(sid + cid) % len(terms)]
        att = round(min(100.0, max(45.0, rng.gauss(86.0, 9.5))), 1)
        midterm = None if rng.random() < 0.03 else round(min(100.0, max(32.0, 50.0 + 0.36 * att + rng.gauss(0, 8.5))), 1)
        completed = 1 if (att > 65.0 and rng.random() > 0.08) else 0
        final_s = None if completed == 0 else round(min(100.0, max(35.0, (midterm or 72.0) * 0.65 + att * 0.32 + rng.gauss(0, 6.0))), 1)
        enrollments.append((eid, sid, cid, term, midterm, final_s, att, completed))
        eid += 1
cur.executemany("INSERT INTO enrollments VALUES (?, ?, ?, ?, ?, ?, ?, ?)", enrollments)
conn.commit()
conn.close()

# 2. Synthetic binary retention predictions for evalkeel
preds_path = os.path.join(work_dir, "retention_preds.csv")
groups = ["Engineering", "Sciences", "Humanities", "Arts"]
with open(preds_path, "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["record_id", "cohort", "term", "outcome", "prob", "baseline_prob"])
    for idx in range(1, 601):
        cohort = groups[idx % len(groups)]
        term = terms[(idx // 4) % len(terms)]
        shift = 0.25 if cohort in ("Engineering", "Sciences") else -0.15
        z = rng.gauss(shift, 1.35)
        p_true = 1.0 / (1.0 + math.exp(-z))
        outcome = 1 if rng.random() < p_true else 0
        prob = min(0.99, max(0.01, round(p_true + rng.gauss(0.0, 0.06), 4)))
        baseline_prob = min(0.99, max(0.01, round(0.55 * p_true + 0.45 * rng.random(), 4)))
        writer.writerow([idx, cohort, term, outcome, prob, baseline_prob])

# 3. Synthetic support ticket classification CSV for textkeel
tickets_path = os.path.join(work_dir, "tickets.csv")
templates = {
    "billing": [
        "Invoice {n} shows duplicate charge on monthly subscription plan",
        "Need updated VAT receipt and refund for canceled seat license",
        "Credit card payment failed during annual enterprise renewal",
        "Billing portal still charges previous tier after downgrade request",
        "Requesting pro-rated invoice credit for unused team seats",
        "ACH wire transfer confirmation missing on quarterly statement",
    ],
    "technical": [
        "CLI returns timeout error when connecting to PostgreSQL replica",
        "Parquet export fails with schema mismatch on nullable float column",
        "High memory spike while running vectorized pipeline on worker node",
        "Webhook signature verification fails with SHA256 digest mismatch",
        "TLS handshake error behind corporate HTTP proxy on port 443",
        "SQLite WAL checkpoint leaves temporary lock file after crash",
    ],
    "account": [
        "Reset multi-factor authentication token for workspace administrator",
        "Unable to accept SAML SSO invitation link expired after signup",
        "Add read-only service role and rotate expired API access key",
        "Transfer organization ownership to security engineering mailbox",
        "Update recovery email address and unlock suspended member profile",
        "Audit log shows unrecognized login attempt requiring session revoke",
    ],
}
ticket_rows = []
for idx in range(1, 181):
    cat = ["billing", "technical", "account"][idx % 3]
    base = rng.choice(templates[cat]).format(n=1000 + idx)
    suffix = rng.choice(["urgent priority", "please advise", "production impact", "verified on v2", "ticket ref " + str(idx)])
    ticket_rows.append((idx, cat, f"{base} ({suffix})"))
with open(tickets_path, "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["ticket_id", "category", "ticket_text"])
    writer.writerows(ticket_rows)

# 4. Synthetic telemetry CSV for Dana statistical report
telemetry_path = os.path.join(work_dir, "telemetry.csv")
services = ["api-edge", "worker-sql", "ingest-pipe"]
with open(telemetry_path, "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["service", "cpu_pct", "p99_ms", "throughput_rps", "errors"])
    for idx in range(1, 241):
        svc = services[idx % len(services)]
        cpu = round(rng.uniform(14.0, 92.0), 2)
        base_ms = 12.0 if svc == "api-edge" else (24.0 if svc == "worker-sql" else 18.0)
        p99 = round(base_ms + 1.45 * cpu + rng.gauss(0.0, 6.5), 2)
        if idx in (27, 89, 143, 211):
            p99 = round(p99 + 115.0, 2)  # synthetic tail latency spikes
        rps = round(max(40.0, 920.0 - 4.2 * cpu + rng.gauss(0.0, 35.0)), 1)
        errs = 0 if p99 < 165.0 else rng.randint(2, 9)
        writer.writerow([svc, cpu, p99, rps, errs])
PY

cat > "$WORK_DIR/demo_report.dana" <<DANA
module SyntheticTelemetryDemo
use Stats

schema TelemetryRow
  service: Text
  cpu_pct: Float
  p99_ms: Float
  throughput_rps: Float
  errors: Int
end

fn main(files: ReadFiles, out: WriteFiles("$WORK_DIR/dana-out/"), console: Console) : Int
  (rows, bad) = try files.read_csv("$WORK_DIR/telemetry.csv", as: TelemetryRow)
  console.print("Telemetry rows loaded: #{rows.count()}, rejected: #{bad.count()}")

  r = Stats.corr(rows, x: .cpu_pct, y: .p99_ms, method: :pearson)
  rho = Stats.corr(rows, x: .cpu_pct, y: .p99_ms, method: :spearman)
  model = Stats.linear_regression(rows, x: .cpu_pct, y: .p99_ms)

  flagged = Stats.outliers(rows, column: .p99_ms, method: :iqr, threshold: 1.5)
  spikes = flagged |> where(.outlier?)

  api = rows |> where(.service == "api-edge")
  worker = rows |> where(.service == "worker-sql")
  diff_test = Stats.t_test(api, worker, column: .p99_ms)

  by_service = rows
    |> group_by(.service)
    |> summarize(
      samples: count(),
      avg_p99_ms: mean(.p99_ms),
      total_errors: sum(.errors)
    )
    |> sort_desc(.avg_p99_ms)

  scatter = rows
    |> chart_scatter(
      x: .cpu_pct,
      y: .p99_ms,
      color: .service,
      trendline: model,
      title: "CPU % vs P99 Latency (r = #{r.round(3)}, rho = #{rho.round(3)})"
    )

  hist = rows
    |> chart_histogram(
      x: .p99_ms,
      bins: 16,
      title: "P99 Latency Distribution (ms)"
    )

  svc_bar = by_service
    |> chart_bar(
      x: .service,
      y: .avg_p99_ms,
      title: "Mean P99 Latency by Service (ms)"
    )

  report = Report.new("Synthetic Service Telemetry Report (Dana)")
    |> add_summary(
      "OLS slope=#{model.slope.round(3)}, intercept=#{model.intercept.round(2)}, R^2=#{model.r_squared.round(3)}, Welch t=#{diff_test.t_stat.round(2)} (p=#{diff_test.p_value.round(4)}), IQR latency spikes=#{spikes.count()}"
    )
    |> add_chart(scatter)
    |> add_chart(hist)
    |> add_chart(svc_bar)
    |> add_table(by_service)
    |> add_table(spikes)

  try out.write_html("telemetry-report.html", report)
  0
end
DANA

mapkeel map "sqlite://$WORK_DIR/acme_academy.db" \
  --html "$ROOT/apps/keel/public/demos/mapkeel-erd.html" \
  --format human

statkeel profile "sqlite://$WORK_DIR/acme_academy.db#enrollments" \
  --html "$ROOT/apps/keel/public/demos/statkeel-profile.html" \
  --format human

evalkeel binary "$WORK_DIR/retention_preds.csv" \
  --y outcome \
  --p prob \
  --compare baseline_prob \
  --group cohort \
  --fold term \
  --title "Retention Risk Model (Synthetic Demo)" \
  --html "$ROOT/apps/keel/public/demos/evalkeel-model-card.html" \
  --format human

textkeel train "$WORK_DIR/tickets.csv" \
  --text ticket_text \
  --label category \
  --out "$WORK_DIR/tickets.tk.json" \
  --export-browser "$ROOT/apps/keel/public/demos/textkeel-playground.html" \
  --format human

dana check "$WORK_DIR/demo_report.dana"
dana run "$WORK_DIR/demo_report.dana"
cp "$WORK_DIR/dana-out/telemetry-report.html" "$ROOT/apps/dana/public/demos/telemetry-report.html"

ls -lh "$ROOT/apps/keel/public/demos/" "$ROOT/apps/dana/public/demos/"
grep -c "<svg" "$ROOT/apps/keel/public/demos/mapkeel-erd.html" "$ROOT/apps/dana/public/demos/telemetry-report.html"
