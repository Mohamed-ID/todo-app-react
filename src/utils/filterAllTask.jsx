export default function FilterAllTask(tasks) {
    tasks.map(ele => {
        return <Task title={ele.title} detail={ele.detail} id={ele.id} wasDone={ele.wasDone} key={ele.id} />
    })
}