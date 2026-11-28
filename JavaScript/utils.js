export const customFilter = (data, callback) => {
        const filteredData = [];
        for (const item of data) {
            if (callback(item)) {
                filteredData.push(item);
            }
        }
        return filteredData;
    }
    
export const customMap = (data, callback) => {
    const mappedData = [];

    for (const item of data) {
        mappedData.push(callback(item));
    }

    return mappedData;
};

export const customReduce = (data, callback, initialValue) => {
    let accumulator = initialValue;

    for (const item of data) {
        accumulator = callback(accumulator, item);
    }

    return accumulator;
};
