// // DeviceIdProvider.jsx
// import { createContext, useContext, useEffect, useState } from "react";

// const DeviceIdContext = createContext(null);

// export function DeviceIdProvider({ children }) {
//   const [deviceId, setDeviceId] = useState(null);

//   useEffect(() => {
//     let id = localStorage.getItem("deviceId");
//     if (!id) {
//       id = crypto.randomUUID();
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