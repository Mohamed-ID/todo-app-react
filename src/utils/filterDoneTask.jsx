export default function FilterDone(tasks) {
    return tasks.filter(ele => ele.wasDone);
}