# Docker Multi-Stage Builds: Image Optimization

A hands-on Docker experiment exploring single-stage builds, multi-stage builds, image-size comparison, and container testing with a simple Node.js HTTP application.

## Project Overview

The goal was to understand how Docker multi-stage builds separate build and production environments and how a smaller production base image can reduce the final container image size.

The application is a small Node.js HTTP server that listens on port `3000` and returns:

```text
Hello from Docker Multi-Stage Build!
```

## Tools and Technologies

- Docker
- Dockerfile
- Node.js
- GitHub Codespaces
- Linux command line

## Project Structure

The application and Docker build files are stored in the `docker-multi-stage/` directory. Screenshots are stored in the repository root.

```text
docker-multi-stage-builds/
├── docker-multi-stage/
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── app.js
│   ├── package.json
│   └── response.txt
├── curl http.jpg
├── docker logs.jpg
├── docker multi build optimized.jpg
├── ls-la.jpg
├── mult docker image.jpg
└── single docker image.jpg
```

## What I Practised

1. Built a simple Node.js HTTP application.
2. Created a single-stage Docker image using `node:22`.
3. Created a multi-stage Dockerfile with a builder stage and a production stage based on `node:22-alpine`.
4. Refined the production stage to copy only the application files needed to run the app.
5. Built and compared the images.
6. Started the optimized container and verified its HTTP response.

## Image Size Comparison

The values below are the **content sizes** reported by `docker images multi-stage-demo`.

| Image | Content size |
|---|---:|
| `multi-stage-demo:single` | 409 MB |
| `multi-stage-demo:multi` | 61.4 MB |
| `multi-stage-demo:optimized` | 61.4 MB |

The multi-stage Alpine-based images were approximately **85% smaller in content size** than the original single-stage image.

**A note about the comparison:** the reduction reflects two changes: separating the build and production stages, and using `node:22-alpine` for the final image instead of the standard `node:22` image. The experiment does not isolate the effect of multi-stage builds from the effect of changing the base image.

The optimized image remained the same size as the first multi-stage image because this small application has no external npm dependencies or build artifacts to exclude.

## Container Test

The optimized image was started with:

```bash
docker run -d --name optimized-app -p 3001:3000 multi-stage-demo:optimized
```

The running container was checked with:

```bash
docker ps
```

The application was tested from the host with:

```bash
curl -i http://localhost:3001
```

The request returned **HTTP 200 OK** and the expected application message.

## Screenshots

### Single-stage image

![Single-stage Docker image](single%20docker%20image.jpg)

### Multi-stage image comparison

![Multi-stage Docker image](mult%20docker%20image.jpg)

### Optimized multi-stage build

![Optimized multi-stage Docker build](docker%20multi%20build%20optimized.jpg)

### Container logs

![Docker container logs](docker%20logs.jpg)

### HTTP response

![Successful HTTP response](curl%20http.jpg)

### Project files

![Project directory listing](ls-la.jpg)

## Troubleshooting and Lessons Learned

- A Docker container can remain in an exited state and still reserve its name. I used `docker ps -a` and removed old containers before reusing their names.
- A build failed when I tried to copy `/app/node_modules` from the builder stage. The project has no dependencies, so npm did not create that directory. I corrected the Dockerfile to copy only files that actually exist.
- Image optimization depends on the application. Excluding dependencies or build artifacts only helps when those items are present.
- A successful image build is not enough: I also started the container, checked its status and logs, and tested the HTTP endpoint.

## Conclusion

This experiment provided practical experience with Docker build stages, base-image selection, image-size inspection, container lifecycle commands, and application verification. It also showed why Dockerfile optimization should be based on the actual requirements and contents of the application.
