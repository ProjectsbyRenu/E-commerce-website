const multer = require("multer")
const path = require("path")

const storage = multer.diskStorage({
    destination: function (req, file, cb){
        cb(null,path.join(__dirname, "../public/images"))
    },
    filename: function (req, file, cb){
        const ext = path.extname(file.originalname)
        const fn = Date.now() + ext;
        cb(null, fn)
    }
})
const upload = multer({storage})
module.exports= upload;