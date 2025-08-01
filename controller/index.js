

function serverCheck(req,res){
    res.json({message:'Server Running Fine'});
}


module.exports = {
    serverCheck,
}