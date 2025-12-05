module.exports = function SortMiddleWare (req,res,next){
    res.locals._sort = {
        enabled:false,
        type:'default'
    };

    if(req.query._sort !== undefined){
        res.locals._sort.enabled = true;
        res.locals._sort.type = req.query.type;
        res.locals._sort.colum = req.query.colum;
    }


    next();

}