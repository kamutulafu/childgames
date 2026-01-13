# 部署指南 (Deployment Guide)

这个应用是一个纯静态的 React 前端应用。你可以选择以下任意一种方式将其部署到你的服务器上。

## 方法一：使用 Docker 部署（推荐）

如果你的服务器安装了 Docker，这是最简单的方式。

1.  **构建镜像**
    在项目根目录下运行：
    ```bash
    docker build -t abc-keyboard-learning .
    ```

2.  **运行容器**
    ```bash
    docker run -d -p 80:80 --name abc-app abc-keyboard-learning
    ```
    现在，你可以通过浏览器访问服务器的 IP 地址（例如 `http://your-server-ip`）来使用应用。

## 方法二：传统 Nginx 部署

如果你想手动部署到现有的 Nginx 服务器：

1.  **本地构建**
    在你的电脑上运行以下命令生成静态文件：
    ```bash
    npm run build
    ```
    构建完成后，你会看到一个 `dist` 文件夹，里面包含了所有的 HTML、CSS 和 JS 文件。

2.  **上传文件**
    将 `dist` 文件夹中的**所有内容**上传到服务器的 Web 目录，例如 `/var/www/html/abc`。

3.  **配置 Nginx**
    修改你的 Nginx 配置文件（通常在 `/etc/nginx/sites-available/default` 或类似位置），添加以下配置以支持单页应用路由：

    ```nginx
    server {
        listen 80;
        server_name your-domain.com; # 替换为你的域名或 IP

        root /var/www/html/abc; # 指向你上传的目录
        index index.html;

        location / {
            try_files $uri $uri/ /index.html;
        }
    }
    ```

4.  **重启 Nginx**
    ```bash
    sudo systemctl restart nginx
    ```

## 方法三：使用 Node.js 静态服务 (最简单测试)

如果你只是想在服务器上快速跑起来，不介意性能：

1.  在服务器上安装 Node.js。
2.  上传整个项目代码到服务器。
3.  在服务器项目目录下运行：
    ```bash
    npm install
    npm run build
    npx serve -s dist -l 80
    ```
