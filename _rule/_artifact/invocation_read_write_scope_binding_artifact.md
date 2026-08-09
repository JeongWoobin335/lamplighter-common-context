## Binding

MUST declare, before launch, the invocation's consumed read set, its write scope, and its landing surfaces.
  why -> a later reader must reconstruct where mechanical execution shaped a result, so this traceable-execution why applies to every invocation that reads any input or writes to any scope or landing surface
MUST NOT read outside the declared read set or write outside the declared write scope.
  why -> a later reader must reconstruct where mechanical execution shaped a result, so this traceable-execution why applies to every invocation that reads any input or writes to any scope or landing surface
MUST NOT land a result outside the declared landing surfaces - an in-scope write at an undeclared landing path is still a violation.
  why -> a later reader must reconstruct where mechanical execution shaped a result, so this traceable-execution why applies to every invocation that reads any input or writes to any scope or landing surface
STOP before launch when the read set, write scope, or landing surfaces are undeclared - undeclared is a STOP, never a launch.
  why -> a later reader must reconstruct where mechanical execution shaped a result, so this traceable-execution why applies to every invocation that reads any input or writes to any scope or landing surface
STOP when any observed read or write lands outside the declared scope - the result is not admitted.
  why -> a later reader must reconstruct where mechanical execution shaped a result, so this traceable-execution why applies to every invocation that reads any input or writes to any scope or landing surface
STOP when any observed landing is at an undeclared surface or any required declared landing is absent - the result is not admitted.
  why -> a later reader must reconstruct where mechanical execution shaped a result, so this traceable-execution why applies to every invocation that reads any input or writes to any scope or landing surface
contract: invocation_read_write_scope_binding_contract
