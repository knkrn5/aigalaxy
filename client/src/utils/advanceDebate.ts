// class DebateManager {
//   constructor(initialMessages = []) {
//     this.messages = initialMessages;
//   }

//   async nextTurn(agentFn, args) {
//     this.messages = await agentFn({ ...args, messages: this.messages });
//     return this.messages;
//   }
// }
