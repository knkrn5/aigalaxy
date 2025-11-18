/* 

const [debateRounds, setDebateRounds] = useState<number>(0);
const [maxRounds, setMaxRounds] = useState<number>(3); // Configure as needed
const [isDebating, setIsDebating] = useState<boolean>(false);

const runDebateRounds = async (
  initialInput: string, 
  rounds: number,
  currentMessages: Message[] = messages
): Promise<void> => {
  setIsDebating(true);
  let latestMessages = currentMessages;
  
  try {
    for (let i = 0; i < rounds; i++) {
      setDebateRounds(i + 1);
      
      // Pro debater responds
      latestMessages = await proDebater({
        API_URL,
        userInput: initialInput,
        debateId,
        debateTitle: debateTitle || "Untitled",
        messages: latestMessages, // ← Pass latest messages
        setMessages,
        setIsProResponding,
        setCurrentProMsg,
        abortControllerRef,
      });
      
      // Check if aborted
      if (abortControllerRef.current?.signal.aborted) {
        break;
      }
      
      // Con debater responds
      latestMessages = await conDebater({
        API_URL,
        userInput: initialInput,
        debateId,
        debateTitle: debateTitle || "Untitled",
        messages: latestMessages, // ← Pass latest messages from pro
        setMessages,
        setIsConResponding,
        setCurrentConMsg,
        abortControllerRef,
      });
      
      // Check if aborted
      if (abortControllerRef.current?.signal.aborted) {
        break;
      }
      
      // Optional: Add delay between rounds
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  } catch (error) {
    console.error("Error in debate rounds:", error);
  } finally {
    setIsDebating(false);
    setDebateRounds(0);
  }
};

const handleGetAIResponse = async (userInput: string) => {
  try {
    if (!userInput.trim()) return;
    
    let title = debateTitle;
    if (!debateTitle || debateTitle === "Untitled") {
      const res = await chatDirectRes(
        userInput,
        "titleGenerator",
        "qwen/qwen3-coder-480b-a35b-instruct"
      );
      title = res;
      setDebateTitle(res);
    }
    
    navigate(`/ai-debate/${debateId}`);
    
    // Run 3 rounds of debate (configurable)
    await runDebateRounds(userInput, maxRounds);
    
  } catch (error) {
    console.error("Error in debate:", error);
  }
}; */