import bcrypt from "bcrypt";
var PasswordWork = /** @class */ (function () {
    function PasswordWork() {
    }
    PasswordWork.prototype.hash = function (pass) {
        var hashpass = bcrypt.hashSync(pass, 12);
        return hashpass;
    };
    PasswordWork.prototype.compare = function (hashed, pass) {
        var hashpass = bcrypt.compareSync(pass, hashed);
        return hashpass;
    };
    return PasswordWork;
}());
export default new PasswordWork();
