module.exports = (io, socket) => {
  socket.on('send_notification', (data) => {
    io.to(data.recipientId).emit('new_notification', data);
  });
};
