let io = null;

const setSocket = (socketServer) => {
  io = socketServer;
};

module.exports = { setSocket, io };
