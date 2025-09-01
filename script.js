document.getElementById('calculate').addEventListener('click', function() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const num3 = parseFloat(document.getElementById('num3').value);
    const num4 = parseFloat(document.getElementById('num4').value);

    const numbers = [num1, num2, num3, num4];
    const result = solve24(numbers);

    if (result) {
        document.getElementById('output').value = result;
    } else {
        document.getElementById('output').value = '无解';
    }
});

function solve24(numbers) {
    const operators = ['+', '-', '*', '/'];
    const permutations = getPermutations(numbers);

    for (let nums of permutations) {
        for (let op1 of operators) {
            for (let op2 of operators) {
                for (let op3 of operators) {
                    const expression1 = `(${nums[0]}${op1}${nums[1]})${op2}(${nums[2]}${op3}${nums[3]})`;
                    const expression2 = `((${nums[0]}${op1}${nums[1]})${op2}${nums[2]})${op3}${nums[3]}`;
                    const expression3 = `(${nums[0]}${op1}(${nums[1]}${op2}${nums[2]}))${op3}${nums[3]}`;
                    const expression4 = `${nums[0]}${op1}((${nums[1]}${op2}${nums[2]})${op3}${nums[3]})`;
                    const expression5 = `${nums[0]}${op1}(${nums[1]}${op2}(${nums[2]}${op3}${nums[3]}))`;

                    const expressions = [expression1, expression2, expression3, expression4, expression5];

                    for (let expr of expressions) {
                        try {
                            if (Math.abs(eval(expr) - 24) < 0.0001) {
                                return expr;
                            }
                        } catch (e) {
                            // 忽略除零等错误
                        }
                    }
                }
            }
        }
    }

    return null;
}

function getPermutations(numbers) {
    const result = [];

    function permute(arr, memo = []) {
        if (arr.length === 0) {
            result.push(memo);
        } else {
            for (let i = 0; i < arr.length; i++) {
                const curr = arr.slice();
                const next = curr.splice(i, 1);
                permute(curr.slice(), memo.concat(next));
            }
        }
    }

    permute(numbers);
    return result;
}

function clear() {
    num1.value = ""
    num2.value = ""
    num3.value = ""
    document.getElementById("output").value = ""
}