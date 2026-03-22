# PropVest Frontend Deployment Guide

## Overview
This guide provides instructions for deploying the PropVest frontend application to a production server.

## Prerequisites
- Docker and Docker Compose installed
- Node.js 20+ installed (for local builds)
- npm or pnpm package manager
- SSL certificates (for HTTPS deployment)

## Build Process

The project has been built successfully. The production build is located in the `.next` directory.

### Manual Build
```bash
npm install
npm run build
```

## Deployment Options

### Option 1: Docker (Recommended)

#### Build Docker Image
```bash
docker build -t propvest-frontend:1.0.0 .
```

#### Run Container
```bash
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  -e NEXT_TELEMETRY_DISABLED=1 \
  propvest-frontend:1.0.0
```

#### Using Docker Compose
```bash
docker-compose up -d
```

This will start:
- PropVest Next.js application on port 3000
- Nginx reverse proxy on ports 80 and 443

### Option 2: Direct Node.js Deployment

#### Install Production Dependencies
```bash
npm install --legacy-peer-deps --only=production
```

#### Start Application
```bash
npm start
```

The application will run on `http://localhost:3000`

### Option 3: PM2 (Process Manager)

#### Install PM2
```bash
npm install -g pm2
```

#### Start with PM2
```bash
pm2 start npm --name "propvest" -- start
pm2 save
pm2 startup
```

#### Monitor
```bash
pm2 monit
pm2 logs propvest
```

## Server Configuration

### Nginx Reverse Proxy
The `nginx.conf` file is configured to:
- Redirect HTTP to HTTPS
- Serve static assets efficiently
- Cache optimization with gzip compression
- Health check endpoint at `/health`

### Environment Variables
Create a `.env.production` file with:
```env
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
```

## SSL/TLS Configuration

### For Self-Signed Certificate (Development)
```bash
mkdir -p ssl
openssl req -x509 -newkey rsa:4096 -nodes -out ssl/certificate.crt -keyout ssl/private.key -days 365
```

### For Production Certificates
1. Obtain certificates from Let's Encrypt or your certificate provider
2. Place them in the `ssl/` directory
3. Uncomment the SSL configuration in `nginx.conf`
4. Update certificate paths in nginx.conf

## Performance Optimization

### Caching Strategy
- Static assets from `/_next/static` are cached for 1 hour
- Public assets are cached for 1 hour
- Gzip compression is enabled for text-based content

### Health Check
Monitor application health:
```bash
curl http://localhost/health
```

## Database Connection (If Required)
If your application connects to a backend API, update the API endpoints in your environment variables:
```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

## Troubleshooting

### Container Won't Start
```bash
docker logs propvest
```

### High Memory Usage
- Check running processes: `docker stats`
- Increase memory allocation in docker-compose.yml

### Nginx Configuration Issues
```bash
docker exec propvest-nginx nginx -t
docker exec propvest-nginx nginx -s reload
```

### Port Already in Use
```bash
# Change ports in docker-compose.yml
# Or kill process using the port
lsof -i :3000  # Find process
kill -9 <PID>  # Kill process
```

## Monitoring and Logging

### View Docker Logs
```bash
docker-compose logs -f propvest
docker-compose logs -f nginx
```

### Health Metrics
Monitor application status:
- Response time
- Error rates
- Memory usage
- CPU usage

## Scaling

For production with high traffic:

1. **Load Balancing**: Use multiple application instances
2. **Content Delivery**: Use CDN for static assets
3. **Caching**: Implement Redis for session management
4. **Database**: Optimize database queries
5. **Monitoring**: Set up application-level metrics

## Update Deployment

### To Deploy New Version
```bash
# Build new image
docker build -t propvest-frontend:2.0.0 .

# Update docker-compose.yml with new image tag and redeploy
docker-compose down
docker-compose up -d
```

### Rollback
```bash
docker-compose down
docker-compose up -d  # Uses previous image if tag is specified
```

## Security Checklist

- [ ] Enable HTTPS/SSL
- [ ] Set secure environment variables
- [ ] Configure firewall rules
- [ ] Enable rate limiting
- [ ] Set up monitoring and alerts
- [ ] Regular security updates
- [ ] Implement DDoS protection
- [ ] Configure Content Security Policy headers

## Support & Documentation

For more information:
- [Next.js Deployment](https://nextjs.org/docs/app/building-your-application/deploying)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [Nginx Documentation](https://nginx.org/en/docs/)
