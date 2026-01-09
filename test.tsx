const [aa, bb] = [1, 2];
// console.log(aa);
// console.log(bb);

interface Dd {
    "test"?: "되냐?",
    "what": any,
    "real?": number,
    real: boolean
};

const tt: Dd = {
    "test": "되냐?",
    "what": "신기",
    "real?": 123,
    real: true
};

const rr: Dd = {        // test가 ? 라서 없어도 에러 안남
    "what": "신기",
    "real?": 123,
    real: true
};



console.log();