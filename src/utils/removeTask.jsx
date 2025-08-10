export default function RemoveTask(list, id) {
    return list.filter(ele => ele.id !== id)
}