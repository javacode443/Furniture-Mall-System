const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/cl97913147/client/index.html'
        }
    },
    getProjectName(){
        return {
            projectName: "基于SpringBoot+Vue的家具商城系统设计与实现"
        } 
    }
}
export default config
