const userId = "394d87b8-ea0e-479b-b714-587267bae610";
// Không lưu userID client (-> accessToken)

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJVc2VyTmFtZSI6ImtoYWliY2RvdG5ldDA1QGdtYWlsLmNvbSIsIkZ1bGxOYW1lIjoia2hhaSBkb3RuZXQiLCJFbWFpbCI6ImtoYWliY2RvdG5ldDA1QGdtYWlsLmNvbSIsIlVzZXJJZCI6IjM5NGQ4N2I4LWVhMGUtNDc5Yi1iNzE0LTU4NzI2N2JhZTYxMCIsImp0aSI6IjMyMmIyODBhLWFkMzYtNDBjZi05ZjEwLWI2ZjQ4ZmM4NjlkNiIsImlhdCI6MTc3NDg3OTUyOCwicm9sZSI6IlVTRVIiLCJuYmYiOjE3NzQ4Nzk1MjgsImV4cCI6MTc3NDg4MzEyOCwiaXNzIjoia2hhaSIsImF1ZCI6InN2X2N5YmVyc29mdCJ9.-nGSmy2kW76kNx0qTdIDCmctUNJ-FpnVFiCv8cALYgM";




let hubClient = new signalR.HubConnectionBuilder()
    .withUrl("http://localhost:5010/cart-hub?access_token=" + token)
    .build();


// console.log('signalr',signalR);

const startSignalR = async () => {
    try{
        await hubClient.start();
        console.log('SignalR Connected.');

    }catch(err){
        console.log(err);
        // setTimeout(startSignalR, 5000);
    }
}
startSignalR();
//lắng nghe ReceiveCartData
hubClient.on("ReceiveCartData", (cartData) => {
    console.log('Received cart data:', cartData);
    // Xử lý dữ liệu giỏ hàng ở đây (ví dụ: cập nhật giao diện người dùng)
    document.querySelector("#gioHang").innerHTML = JSON.stringify(cartData);

});


window.getGioHangDB = async () => {
    hubClient.invoke("getCartByUserId");

}

