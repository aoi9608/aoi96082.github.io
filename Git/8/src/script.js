function init() {
        let canvas = document.getElementById("canvas");
        let ctx = canvas.getContext("2d"); // 描画コンテキスト取得

    /* ドイツ国旗 */
        ctx.fillStyle = "black";
        ctx.fillRect(50, 100, 180, 40);

        ctx.fillStyle = "red";
        ctx.fillRect(50, 140, 180, 40);

        ctx.fillStyle = "yellow";
        ctx.fillRect(50, 180, 180, 40);

        ctx.strokeStyle = "black";
        ctx.lineWidth = 1;
        ctx.strokeRect(50, 100, 180, 120);

    /* 日本国旗 */
        ctx.strokeStyle = "black";
        ctx.lineWidth = 1;
        ctx.strokeRect(50, 300, 180, 120);

        ctx.fillStyle = "white";
        ctx.fillRect(50, 300, 180, 120);

        ctx.beginPath();
        ctx.arc(140, 360, 35, 0, Math.PI * 2);
        ctx.fillStyle = "red";
        ctx.fill();
}