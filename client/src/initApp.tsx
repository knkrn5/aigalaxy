// // DeviceIdProvider.jsx
// import { createContext, useContext, useEffect, useState } from "react";
// import { v4 as uuidv4 } from "uuid";

// const DeviceIdContext = createContext(null);

// export function DeviceIdProvider({ children }) {
//   const [deviceId, setDeviceId] = useState(null);

//   useEffect(() => {
//     let id = localStorage.getItem("deviceId");
//     if (!id) {
//       id = uuidv4;
//       localStorage.setItem("deviceId", id);
//     }
//     setDeviceId(id);
//   }, []);

//   return (
//     <DeviceIdContext.Provider value={deviceId}>
//       {children}
//     </DeviceIdContext.Provider>
//   );
// }

// export function useDeviceId() {
//   return useContext(DeviceIdContext);
// }