# Knowledge — what a total order presupposes

*Derived by reading [`_task/resolution_order_task.md`](../_task/resolution_order_task.md).*

## What the task presupposes

- **A closed step set.** Assigning distinct positions presupposes knowing all the steps. An open set makes the order partial no matter how carefully the known steps are placed.
- **That step effects are order-sensitive.** Fixing an order matters only because applying step A before step B can give a different state than the reverse. The task presupposes that sensitivity has been checked, not assumed.
- **That deliberate placements have reasons that outlive the author.** Recording a reason presupposes the reason is a property of the rules, not a recollection.
- **That the settling instant is single.** A total order over steps is only meaningful within one instant; two settlement sites would need an order between the sites as well.

## The load-bearing fact

"No ties" is a **structural** property, obtained by construction, not a behaviour obtained at runtime. It is achieved when the position assignment is injective — and it is lost the moment a step is added without a position, which is why the closed step set is the real obligation.

## Chain position

← requiresKnowledge — [resolution_order_task](../_task/resolution_order_task.md)
→ appliedThrough — [resolution_order_method](../_method/resolution_order_method.md)
