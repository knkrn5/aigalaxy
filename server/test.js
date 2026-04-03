 const line = "CONTENT: This is a streamed content chunk.";
 
 const match = /^(CONTENT|REASONING): (.*)$/.exec(line);

 console.log(match)