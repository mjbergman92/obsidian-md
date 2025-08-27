# AWS Batch
A batch job is a script or docker image, combines with a configuration defining the resources required, then the job can be sent the the job queue for scheduling, where the Batch Compute Environment handles the launch, management, and termination of resources involved (EC2 and ECS/Fargate).

# AWS LightSail
It is similar to EC2. LightSail is a bit simpler. There's no autoscaling, but there is load balancing. It supports virtual servers, databases, and load balancers. This would be the suggestion for non-technical users who want to deploy a service on the cloud.

# Docker Containers and Microservices
Containers aim to reduce the overhead of an OS for each service. These are much more resource efficient without the overhead of the OS.  

Microservices spread out the logic and break down pieces into different AWS resources for cloud native applications. AWS has services / resources for many use cases, i.e. authentication, REST API, S3 buckets, etc. The microservices act as the first step in the interface for apps and the configured infrastructure. 
