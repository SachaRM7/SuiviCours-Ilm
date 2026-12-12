"""Aggregates only, one data source. No payloads, resource labels or account identifiers logged."""

import datetime as dt
import math
from zoneinfo import ZoneInfo

from vault import check


def recent(client, project):
    # Metric descriptors are not time-series reads. Active means roughly the last 25 hours.
    summary = {}
    for metric in (
        "firestore.googleapis.com/document/read_ops_count",
        "storage.googleapis.com/api/request_count",
    ):
        res = client.get(
            f"https://monitoring.googleapis.com/v3/projects/{project}/metricDescriptors",
            params={
                "filter": f'metric.type = "{metric}"',
                "activeOnly": "true",
                "fields": "metricDescriptors(type),nextPageToken",
            },
        )
        if not res.is_success:
            summary[metric] = res.status_code
            break
        data = res.json()
        summary[metric] = (
            any(m["type"] == metric for m in data.get("metricDescriptors", []))
            if not data.get("nextPageToken")
            else "unknown"
        )
    return summary


def quantity(point):
    v = point["value"]
    if "distributionValue" in v:
        d = v["distributionValue"]
        return math.ceil(int(d.get("count", 0)) * float(d.get("mean", 0)))
    return (
        math.ceil(float(v["doubleValue"]))
        if "doubleValue" in v
        else int(v["int64Value"])
    )


def usage(client, project, bucket):
    now = dt.datetime.now(dt.UTC)
    today = now.astimezone(ZoneInfo("America/Los_Angeles")).replace(
        hour=0, minute=0, second=0, microsecond=0
    )
    month = today.replace(day=1).astimezone(dt.UTC) - dt.timedelta(hours=9)
    recent_start = now - dt.timedelta(days=3)
    gc = f'resource.type="gcs_bucket" AND resource.labels.bucket_name="{bucket}"'
    fire = 'resource.type="firestore.googleapis.com/Database" AND resource.labels.database_id="(default)"'
    service = 'resource.type="consumed_api" AND resource.labels.service="firestore.googleapis.com"'
    specs = [
        ("reads", "firestore.googleapis.com/document/read_ops_count", fire, today),
        (
            "firestore_bytes",
            "serviceruntime.googleapis.com/api/response_sizes",
            service,
            month,
        ),
        ("bucket_requests", "storage.googleapis.com/api/request_count", gc, month),
        ("bucket_sent", "storage.googleapis.com/network/sent_bytes_count", gc, month),
        (
            "bucket_count",
            "storage.googleapis.com/storage/object_count",
            gc,
            recent_start,
        ),
        (
            "bucket_bytes",
            "storage.googleapis.com/storage/total_bytes",
            gc,
            recent_start,
        ),
    ]
    report = {}
    for name, metric, filters, start in specs:
        gauge = start == recent_start
        params = {
            "interval.startTime": start.astimezone(dt.UTC).isoformat(),
            "interval.endTime": now.isoformat(),
            "filter": f'project="{project}" AND metric.type="{metric}" AND ' + filters,
            "aggregation.alignmentPeriod": "3600s",
            "aggregation.perSeriesAligner": "ALIGN_MAX" if gauge else "ALIGN_SUM",
            "aggregation.crossSeriesReducer": "REDUCE_SUM",
            "fields": "timeSeries(points(value)),nextPageToken",
            "pageSize": 1024,
        }
        res = client.get(
            f"https://monitoring.googleapis.com/v3/projects/{project}/timeSeries",
            params=params,
        )
        if not res.is_success:
            report[name] = {"status": res.status_code}
            if res.status_code != 400:
                break
            continue
        data = res.json()
        series = data.get("timeSeries", [])
        check(len(series) <= 1)
        if data.get("nextPageToken") or not series:
            report[name] = None
            continue
        points = [quantity(p) for p in series[0].get("points", [])]
        report[name] = (max(points) if gauge else sum(points)) if points else None
    return report
