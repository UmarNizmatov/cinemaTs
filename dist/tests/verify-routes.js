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
import assert from "node:assert/strict";
import app from "../app.js";
var startTestServer = function () { return __awaiter(void 0, void 0, void 0, function () {
    var server, port;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                server = app.listen(0);
                return [4 /*yield*/, new Promise(function (resolve, reject) {
                        server.once("listening", function () { return resolve(); });
                        server.once("error", reject);
                    })];
            case 1:
                _a.sent();
                port = server.address().port;
                return [2 /*return*/, {
                        baseUrl: "http://127.0.0.1:".concat(port),
                        close: function () { return __awaiter(void 0, void 0, void 0, function () {
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, new Promise(function (resolve, reject) {
                                            server.close(function (error) {
                                                if (error) {
                                                    reject(error);
                                                    return;
                                                }
                                                resolve();
                                            });
                                        })];
                                    case 1:
                                        _a.sent();
                                        return [2 /*return*/];
                                }
                            });
                        }); },
                    }];
        }
    });
}); };
var run = function () { return __awaiter(void 0, void 0, void 0, function () {
    var server, rootResponse, _a, _b, registerResponse, loginResponse, usersResponse, _c, _d, cinemaResponse, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0: return [4 /*yield*/, startTestServer()];
            case 1:
                server = _g.sent();
                _g.label = 2;
            case 2:
                _g.trys.push([2, , 11, 13]);
                return [4 /*yield*/, fetch("".concat(server.baseUrl, "/"))];
            case 3:
                rootResponse = _g.sent();
                assert.equal(rootResponse.status, 200);
                _b = (_a = assert).equal;
                return [4 /*yield*/, rootResponse.text()];
            case 4:
                _b.apply(_a, [_g.sent(), "Hello from TypeScript + Express!"]);
                return [4 /*yield*/, fetch("".concat(server.baseUrl, "/api/v1/auth/register"), {
                        method: "POST",
                        headers: {
                            "content-type": "application/json",
                        },
                        body: JSON.stringify({}),
                    })];
            case 5:
                registerResponse = _g.sent();
                assert.equal(registerResponse.status, 400);
                return [4 /*yield*/, fetch("".concat(server.baseUrl, "/api/v1/auth/login"), {
                        method: "POST",
                        headers: {
                            "content-type": "application/json",
                        },
                        body: JSON.stringify({}),
                    })];
            case 6:
                loginResponse = _g.sent();
                assert.equal(loginResponse.status, 400);
                return [4 /*yield*/, fetch("".concat(server.baseUrl, "/api/v1/users"))];
            case 7:
                usersResponse = _g.sent();
                assert.equal(usersResponse.status, 401);
                _d = (_c = assert).equal;
                return [4 /*yield*/, usersResponse.json()];
            case 8:
                _d.apply(_c, [(_g.sent()).message,
                    "Authorization header is required"]);
                return [4 /*yield*/, fetch("".concat(server.baseUrl, "/api/v1/cinema"))];
            case 9:
                cinemaResponse = _g.sent();
                assert.equal(cinemaResponse.status, 401);
                _f = (_e = assert).equal;
                return [4 /*yield*/, cinemaResponse.json()];
            case 10:
                _f.apply(_e, [(_g.sent()).message,
                    "Authorization header is required"]);
                console.log("Route verification passed");
                return [3 /*break*/, 13];
            case 11: return [4 /*yield*/, server.close()];
            case 12:
                _g.sent();
                return [7 /*endfinally*/];
            case 13: return [2 /*return*/];
        }
    });
}); };
void run();
