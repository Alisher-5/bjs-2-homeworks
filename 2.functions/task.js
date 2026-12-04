function getArrayParams(...arr) {
  let min = Infinity;
  let max = -Infinity;
  let sum = 0;
  let avg;

  for (let i = 0; i < arr.length; i++) {
    if ( arr[i] > max) {
      max = arr[i];
    }
    if ( arr[i] < min) {
    min = arr[i]
  } 

    sum += arr[i];
  } 

  avg = sum / arr.length;
  
  let avgFixed = Number(avg.toFixed(2));

  return { min: min, max: max, avg: avgFixed };
}

getArrayParams(-99, 99, 10);


function summElementsWorker(...arr) {
  let sum = 0;
  if (arr.length === 0) {
    return 0;
  }

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum;
}


function differenceMaxMinWorker(...arr) {
  if (arr.length === 0) {
    return 0;
  }

  let min = Infinity;
  let max = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }

    if (arr[i] < min) {
      min = arr[i];
    }
  }

  return max - min;
}


function differenceEvenOddWorker(...arr) {
  if (arr.length === 0) {
    return 0;
  }

  let evenSum = 0;
  let oddSum = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenSum += arr[i];
    } else {
      oddSum += arr[i];
    }
  }

  return evenSum - oddSum;
}


function averageEvenElementsWorker(...arr) {
  if (arr.length === 0) {
    return 0;
  }

  let evenSum = 0;
  let evenCount = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenSum += arr[i];
      evenCount++;
    }
  }

  if (evenCount === 0) {
    return 0;
  } else {
    return evenSum / evenCount;
  }
}

function makeWork (arrOfArr, func) {
  let maxWorkerResult = -Infinity;
  for (let i = 0; i < arrOfArr.length; i++) {
    const newFunc = func(...arrOfArr[i])

    if ( newFunc > maxWorkerResult) {
      maxWorkerResult = newFunc;
    }
  } 

  return maxWorkerResult;
}
