function handleJoinFileRoom(socket, fileId) {
    const room = `file:${fileId}`;
    socket.join(room);
    console.log(`[${socket.id}] присоединился к комнате ${room}`);

    // Можно отправить подтверждение клиенту
    socket.emit('joined-file', { fileId, room });
}

module.exports = {
    handleJoinFileRoom,
};