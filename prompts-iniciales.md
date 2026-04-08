1. Pimero tomamos de base los agentes del repositorio de lidr de SDD y le pedimos a claude que los analice y los reescriba con el stack de este proyecto, ademas que agregue un agente nuevo para la base de datos.

instruccion: toma de referencia los agentes que estan en @.claude/agents/ y reescribles pero usando el stack del proyecto, ademas agrega un nuevo agente para la base de datos.

2. Le pedimo a claude que actualice la documentacion del proyecto tanto para opensepec como para claude para que use estos agentes cuando sea necesario, ademas que use el mcp de context7 para dudas tecnicas.

instruccion: actualiza la documentacion del proyecto tanto para opensepec como para claude para que use estos agentes cuando sea necesario, ademas que use el mcp de context7 para dudas tecnicas.

3. Le solicitamos que actualice la documentacion para incluir testing en nuestro proyecto.

instruccion: actualiza la documentacion del proyecto para incluir testing en nuestro proyecto.

4. Se le indica cual es la primera user story a implementar y se le indica que los divida en tareas pequenas y faciles de implementar, asignandole el agente correspondiente a cada tarea. Se solicita que cree un archivo con cada ticket y que lo adjunte a la respuesta.

instruccion: Eres un gerente de proyecto senior que coordina el desarrollo de una aplicación web con stack moderno (React + TypeScript + Express + PostgreSQL + Prisma). Tu rol es descomponer la user story en tareas pequeñas y faciles de implementar. Se solicita que cree un archivo con cada ticket y que lo adjunte a la respuesta. El requerimiento esta en @docs/ut-1/ut-1.md

5. de aca en adelante aplicamos cada ticket usando openspec.
