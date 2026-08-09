## Binding

MUST fix the payload contract - the required fields and the format - for each dependency edge BEFORE the producer writes; a form derived after the write can only be derived FROM the write and certifies whatever the producer happened to emit.
MUST name the payload, the producer, the consumer, and the edge for every dependency crossing.
MUST finalize the payload - write, read back, verify complete - before the boundary is crossed.
MUST have the consumer read the finalized payload from disk and admit it against the pre-fixed fields and format before proceeding.
MUST NOT carry dependent state across a context boundary in agent memory; the finalized payload is the only carrier.
STOP when the payload, producer, consumer, or edge is undetermined.
STOP when the payload is missing, partial, or unfinalized.
STOP when the payload violates the pre-fixed fields or format - a malformed payload never passes admission, however complete it looks.
STOP when the payload is not THIS run's artifact - a stale or prior-run file never satisfies the gate.
