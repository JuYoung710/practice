// id가 아니라 class이면 querySelector를 사용
const TodoInput = document.getElementById("todoInput")
const AddButton = document.getElementById("addBtn")
const TodoList = document.getElementById("todoList")

const todos = []

function render() {
    // ul태그 비우기
    TodoList.innerHTML=""
    // 비운 후 li태그를 계속해서 채워줘야함
    todos.forEach((todo, index) => {
        const li = document.createElement("li")
        /*
            {
                text:"여름휴가",
                done: false
            }
        */
        // HTML 요소에 CSS 클래스를 추가하는 메서드
        if (todo.done) li.classList.add("done")

        // 하나의 박스 안에 담으려고
        // class이름 정의
        const left = document.createElement("div")
        left.className = "left"

        // 체크박스
        // input을 받음
        const checkBox = document.createElement("input")
        checkBox.type = "checkbox"
        // check됨 true, check 안됨 false
        checkBox.checked = "done"

    })
}