// import { useState } from "react";
// import { useParams } from "react-router";
// import { globalAxios } from "../api/axios";

// export function useDebateInit() {
//   const [debateId, setDebateId] = useState("");

//   console.log(useParams<{ debateId: string }>());

//   if (!debateId) {
//     const res = await globalAxios.get("/debate/init");
//     console.log("res.data from init", res.data);
//   }

//   return { debateId };
// }
