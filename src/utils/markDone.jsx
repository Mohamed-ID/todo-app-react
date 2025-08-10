export default function MarkDone(list, id) {
    return list.map(ele => 
        ele.id === id ? {...ele, wasDone: !ele.wasDone} : ele
    );
}