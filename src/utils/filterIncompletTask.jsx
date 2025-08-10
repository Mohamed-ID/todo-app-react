export default function FilterIncomplet(tasks) {
    return tasks.filter(ele => !ele.wasDone);
}