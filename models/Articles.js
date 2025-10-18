const mongoose=require('mongoose')

const SectionSchema=new mongoose.Schema({
    reference:String,
    designation:String,
    n_serie:String,
    position:String,
    bureau:String,
    section:String,
    date_distribution:Date,


})

const ArticleModel=mongoose.model("Article",ArticleSchema);
module.exports=ArticleModel;