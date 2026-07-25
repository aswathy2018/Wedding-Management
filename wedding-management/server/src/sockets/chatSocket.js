module.exports = (io, socket) => {
  socket.on('send_message', (data) => {
    io.emit('receive_message', data);
  });
};
