// class DebateManager {
//   constructor(initialMessages = []) {
//     this.messages = initialMessages;
//   }

//   async nextTurn(agentFn, args) {
//     this.messages = await agentFn({ ...args, messages: this.messages });
//     return this.messages;
//   }
// }


//*** usage */
// const debate = new DebateManager([]);

// await debate.nextTurn(proDebater, {...});
// await debate.nextTurn(conDebater, {...});
