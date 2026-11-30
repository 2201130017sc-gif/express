const express = require("express");
const router = express.Router();

router.get("/", async function(req, res, next) {
    try {
        const response = await fetch(
            "https://dog.ceo/api/breeds/image/random"
        );

        const data = await response.json();

        res.send(`
            <h1>ランダム犬画像</h1>
            <p>Dog APIを利用した画像取得</p>
            <img src="${data.message}" width="400">
        `);
    } catch (error) {
        next(error);
    }
});

module.exports = router;