## Binding

MUST declare, before launch, the invocation's consumed read set, its write scope, and its landing surfaces.
MUST NOT read outside the declared read set or write outside the declared write scope.
MUST NOT land a result outside the declared landing surfaces - an in-scope write at an undeclared landing path is still a violation.
STOP before launch when the read set, write scope, or landing surfaces are undeclared - undeclared is a STOP, never a launch.
STOP when any observed read or write lands outside the declared scope - the result is not admitted.
STOP when any observed landing is at an undeclared surface or any required declared landing is absent - the result is not admitted.
