
import PolluxWeb from "polluxweb";

// INSTANCES FOR POLLUXWEB CONTAINS (FULL HOST)
  const polluxwebOnlyFullHost = new PolluxWeb({
    fullHost: import.meta.env.VITE_API_NODEURL,
  })

// INSTANCES FOR POLLUXWEB CONTAINS (FULL HOST, PRIVATE KEY)
const polluxwebFullHostPrivateKey = new PolluxWeb({
    fullHost: import.meta.env.VITE_API_NODEURL,
    privateKey: '540c0dc73de95e31344d65c09903948276a85671c57b552eb4904a3630a511da'
  });

// INSTANCES FOR POLLUXWEB CONTAINS (FULL HOST, PRIVATE KEY, SOLIDITY NODE)
const polluxwebFullHostPrivateKeySolidityNode = new PolluxWeb({
  fullHost: import.meta.env.VITE_API_NODEURL, 
  solidityNode: import.meta.env.VITE_SOLIDITY_NODE,
  privateKey: '540c0dc73de95e31344d65c09903948276a85671c57b552eb4904a3630a511da'
});

 export {
    polluxwebOnlyFullHost,
    polluxwebFullHostPrivateKey,
    polluxwebFullHostPrivateKeySolidityNode,
 }

