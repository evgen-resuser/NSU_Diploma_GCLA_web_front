const {handleJoinFileRoom} = require("./handlers")

function initSocket(io) {
  io.on('connection', (socket) => {
    const { fileId } = socket.handshake.query;

    if (fileId) {
        handleJoinFileRoom(socket, fileId);
    } else {
        console.log(`[${socket.id}] подключился без fileId`);
        socket.emit('error', { message: 'fileId обязателен для подключения' });

        setTimeout(() => {
            socket.disconnect(true);
        }, 100);
    }

    socket.on('disconnect', () => {
        console.log(`[${socket.id}] отключился`);
    });
  });
};

module.exports = {
    initSocket, 
};
