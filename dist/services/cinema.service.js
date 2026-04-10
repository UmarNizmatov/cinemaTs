var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
import { pool } from "../config/db.js";
var CinemaServices = /** @class */ (function () {
    function CinemaServices() {
    }
    CinemaServices.prototype.getAllCinema = function () {
        return __awaiter(this, void 0, void 0, function () {
            var allFilms;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, pool.query("SELECT * FROM movies ORDER BY created_at DESC;")];
                    case 1:
                        allFilms = _a.sent();
                        return [2 /*return*/, allFilms.rows];
                }
            });
        });
    };
    CinemaServices.prototype.createCinema = function (data) {
        return __awaiter(this, void 0, void 0, function () {
            var created_Movie;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, pool.query("INSERT INTO movies(title,description,duration,release_date) VALUES($1,$2,$3,$4) RETURNING *;", [data.title, data.description, data.duration, data.release_date])];
                    case 1:
                        created_Movie = _a.sent();
                        if (!created_Movie.rowCount)
                            throw new Error("Movie wasn;t created");
                        return [2 /*return*/, created_Movie.rows[0]];
                }
            });
        });
    };
    CinemaServices.prototype.getCinemaById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var movie;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, pool.query("SELECT * FROM movies WHERE id = $1 LIMIT 1;", [id])];
                    case 1:
                        movie = _a.sent();
                        if (!movie.rowCount)
                            throw new Error("Movies with this Id does not exist");
                        return [2 /*return*/, movie.rows[0]];
                }
            });
        });
    };
    CinemaServices.prototype.updateMovieById = function (id, data) {
        return __awaiter(this, void 0, void 0, function () {
            var currentMovie, title, duration, updatedMovie;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, this.getCinemaById(id)];
                    case 1:
                        currentMovie = _c.sent();
                        title = (_a = data.title) !== null && _a !== void 0 ? _a : currentMovie.title;
                        duration = (_b = data.duration) !== null && _b !== void 0 ? _b : currentMovie.duration;
                        return [4 /*yield*/, pool.query("UPDATE movies SET title = $1, duration = $2 WHERE id = $3 RETURNING *;", [title, duration, id])];
                    case 2:
                        updatedMovie = _c.sent();
                        if (!updatedMovie.rowCount)
                            throw new Error("Movies with this Id does not exist");
                        return [2 /*return*/, updatedMovie.rows[0]];
                }
            });
        });
    };
    CinemaServices.prototype.deleteMovieById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var deleted_Movie;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, pool.query("DELETE FROM movies WHERE id = $1 RETURNING id;", [id])];
                    case 1:
                        deleted_Movie = _a.sent();
                        if (!deleted_Movie.rowCount)
                            throw new Error("Movies with this Id does not exist");
                        return [2 /*return*/];
                }
            });
        });
    };
    return CinemaServices;
}());
export default new CinemaServices();
