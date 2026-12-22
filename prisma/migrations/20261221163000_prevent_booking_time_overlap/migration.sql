ALTER TABLE "Booking"
ADD CONSTRAINT "booking_valid_time_range"
CHECK ("startAt" < "endAt");

ALTER TABLE "Booking"
ADD CONSTRAINT "booking_no_active_overlap"
EXCLUDE USING GIST (
    tstzrange("startAt", "endAt", '[)') WITH &&
)
WHERE (
    "status" IN (
        'PENDING'::"BookingStatus",
        'APPROVED'::"BookingStatus"
    )
);