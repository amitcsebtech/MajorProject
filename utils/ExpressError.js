// class ExpressError extends Error{
//     constructor(status,message){
//         super();
//         this.status = status;
//         this.message = message;
//     }
// };

// module.exports = ExpressError;

class ExpressError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}
module.exports = ExpressError;
