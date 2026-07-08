# Simple Shop (Dockerized Static Website)
This is a static website containerized using Docker and deployed to Docker Hub.

![Homepage](images/Homepage.png)

# Technology Used
-HMTL
-CSS
-Docker
-Git / Github

# Features
- Static HTML website
- Docker containerized
- Runs on Nginx
- Published to Docker Hub

## Build Image
docker build -t simple-shop .
![Docker](images/docker-build.png)

## Run Image
docker run -d -p 8080:80 baffour/simple-shop:latest
![Docker](images/docker-run.png)

## Push image to DockerHub
docker tag simple-shop:latest baffour/simple-shop:latest
docker push baffour/simple-shop:latest
![Docker](images/docker-push.png)

## Project Structure
![Project-Structure](images/project-structure.png)


## DockerHub link
(https://hub.docker.com/r/baffour/simple-shop)
