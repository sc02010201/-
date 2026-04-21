const base = {
    get() {
        return {
            url : "http://localhost:8080/springboot37ti7c59/",
            name: "springboot37ti7c59",
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/springboot37ti7c59/front/dist/index.html'
        };
    },
    getProjectName(){
        return {
            projectName: "基于Spring Boot的个性化教育学习平台的设计与实现"
        } 
    }
}
export default base
