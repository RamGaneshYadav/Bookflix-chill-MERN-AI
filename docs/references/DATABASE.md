# 💾 Database References & Resources

Complete reference guide for MongoDB, Mongoose, and database-related tools and best practices used in Bookflix & Chill.

## 📋 Quick Navigation

- [MongoDB Core](#mongodb-core)
- [MongoDB Atlas](#mongodb-atlas)
- [Mongoose ODM](#mongoose-odm)
- [Query & Aggregation](#query--aggregation)
- [Indexing & Performance](#indexing--performance)
- [Backup & Recovery](#backup--recovery)
- [Data Validation](#data-validation)
- [Database Tools](#database-tools)
- [Best Practices](#best-practices)

---

## MongoDB Core

### MongoDB Official Documentation
- 🔗 [MongoDB Official Documentation](https://docs.mongodb.com)
- 🔗 [MongoDB Manual](https://docs.mongodb.com/manual)
- 🔗 [MongoDB Quick Start](https://docs.mongodb.com/manual/introduction)
- 📖 [MongoDB Blog](https://www.mongodb.com/blog)
- 🎓 [MongoDB University](https://university.mongodb.com)

### Installation & Setup
- 🔗 [MongoDB Community Installation](https://docs.mongodb.com/manual/installation)
- 🔗 [MongoDB on Windows](https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows)
- 🔗 [MongoDB on macOS](https://docs.mongodb.com/manual/tutorial/install-mongodb-on-os-x)
- 🔗 [MongoDB on Linux](https://docs.mongodb.com/manual/administration/install-on-linux)
- 🔗 [MongoDB Docker Image](https://hub.docker.com/_/mongo)

### MongoDB Shell
- 🔗 [mongosh (MongoDB Shell) Documentation](https://docs.mongodb.com/mongodb-shell/current)
- 🔗 [mongosh Quick Reference](https://docs.mongodb.com/mongodb-shell/reference/mongo-compatibility)

### BSON Data Types
- 🔗 [BSON Data Types](https://docs.mongodb.com/manual/reference/bson-types)
- 🔗 [BSON Size Limitations](https://docs.mongodb.com/manual/reference/limits#bson-document-size)

---

## MongoDB Atlas

### MongoDB Atlas Official
- 🔗 [MongoDB Atlas Official Documentation](https://docs.atlas.mongodb.com)
- 🔗 [Atlas Getting Started](https://docs.atlas.mongodb.com/getting-started)
- 🔗 [Atlas Cluster Management](https://docs.atlas.mongodb.com/create-new-cluster)

### Cluster Deployment
- 🔗 [Create a Cluster](https://docs.atlas.mongodb.com/create-new-cluster)
- 🔗 [Shared Tier Clusters](https://docs.atlas.mongodb.com/create-new-cluster)
- 🔗 [Dedicated Tier Clusters](https://docs.atlas.mongodb.com/create-dedicated-cluster)
- 🔗 [Network Access Configuration](https://docs.atlas.mongodb.com/security/add-ip-address-to-list)
- 🔗 [Database Users](https://docs.atlas.mongodb.com/security-add-mongodb-users)

### Atlas Search
- 🔗 [Atlas Search Documentation](https://docs.atlas.mongodb.com/atlas-search)
- 🔗 [Full-Text Search Setup](https://docs.atlas.mongodb.com/atlas-search/create-index)
- 🔗 [Atlas Vector Search](https://docs.atlas.mongodb.com/atlas-vector-search/vector-search-overview)

### Atlas Data Services
- 🔗 [Data API Documentation](https://www.mongodb.com/docs/atlas/app-services/data-api)
- 🔗 [Triggers & Functions](https://docs.atlas.mongodb.com/triggers)
- 🔗 [GraphQL API](https://docs.atlas.mongodb.com/graphql)

### Backup & Restore
- 🔗 [Backup & Restore Documentation](https://docs.atlas.mongodb.com/backup)
- 🔗 [On-Demand Snapshots](https://docs.atlas.mongodb.com/backup/back-up-cluster-with-snapshot)
- 🔗 [Continuous Backups](https://docs.atlas.mongodb.com/backup/continuous-backups)

---

## Mongoose ODM

### Mongoose Official
- 🔗 [Mongoose Official Documentation](https://mongoosejs.com)
- 🔗 [Mongoose API Reference](https://mongoosejs.com/docs/api.html)
- 🔗 [Mongoose GitHub Repository](https://github.com/Automattic/mongoose)
- 📦 [NPM Package](https://www.npmjs.com/package/mongoose)

### Mongoose Guides
- 🔗 [Mongoose Getting Started](https://mongoosejs.com/docs/index.html)
- 🔗 [Mongoose Models](https://mongoosejs.com/docs/models.html)
- 🔗 [Mongoose Schemas](https://mongoosejs.com/docs/guide.html)
- 🔗 [Mongoose Connections](https://mongoosejs.com/docs/connections.html)

### Mongoose Schemas
- 🔗 [Schema Documentation](https://mongoosejs.com/docs/schematypes.html)
- 🔗 [Schema Types](https://mongoosejs.com/docs/schematypes.html)
- 🔗 [Schema Validation](https://mongoosejs.com/docs/validation.html)
- 🔗 [Schema Middleware/Hooks](https://mongoosejs.com/docs/middleware.html)

### Mongoose Queries
- 🔗 [Query Documentation](https://mongoosejs.com/docs/queries.html)
- 🔗 [Query Helpers](https://mongoosejs.com/docs/guides/query.html)
- 🔗 [Lean Queries](https://mongoosejs.com/docs/tutorials/lean.html)

### Mongoose Population
- 🔗 [Population Documentation](https://mongoosejs.com/docs/populate.html)
- 🔗 [Populate with Conditions](https://mongoosejs.com/docs/populate.html#cross-db-populate)
- 🔗 [Multiple Levels of Population](https://mongoosejs.com/docs/api/query.html#Query.prototype.populate())

### Mongoose Plugins
- 🔗 [Mongoose Plugins](https://mongoosejs.com/docs/plugins.html)
- 🔗 [Popular Mongoose Plugins](https://mongoosejs.com/docs/plugins.html#example)

---

## Query & Aggregation

### MongoDB Query Operators
- 🔗 [Query Operators Documentation](https://docs.mongodb.com/manual/reference/operator/query)
- 🔗 [Comparison Operators](https://docs.mongodb.com/manual/reference/operator/query/#comparison)
- 🔗 [Logical Operators](https://docs.mongodb.com/manual/reference/operator/query/#logical)
- 🔗 [Array Operators](https://docs.mongodb.com/manual/reference/operator/query/#array)
- 🔗 [Text Search Operators](https://docs.mongodb.com/manual/reference/operator/query/text)

### Aggregation Framework
- 🔗 [Aggregation Pipeline Documentation](https://docs.mongodb.com/manual/reference/operator/aggregation)
- 🔗 [Aggregation Pipeline Stages](https://docs.mongodb.com/manual/reference/operator/aggregation-pipeline)
- 🔗 [Common Aggregation Stages](https://docs.mongodb.com/manual/core/aggregation-pipeline)

### Aggregation Operators
- 🔗 [$match Stage](https://docs.mongodb.com/manual/reference/operator/aggregation/match)
- 🔗 [$group Stage](https://docs.mongodb.com/manual/reference/operator/aggregation/group)
- 🔗 [$lookup Stage](https://docs.mongodb.com/manual/reference/operator/aggregation/lookup)
- 🔗 [$project Stage](https://docs.mongodb.com/manual/reference/operator/aggregation/project)
- 🔗 [$sort Stage](https://docs.mongodb.com/manual/reference/operator/aggregation/sort)
- 🔗 [$limit Stage](https://docs.mongodb.com/manual/reference/operator/aggregation/limit)
- 🔗 [$skip Stage](https://docs.mongodb.com/manual/reference/operator/aggregation/skip)
- 🔗 [$unwind Stage](https://docs.mongodb.com/manual/reference/operator/aggregation/unwind)
- 🔗 [$facet Stage](https://docs.mongodb.com/manual/reference/operator/aggregation/facet)

### Mongoose Aggregation
- 🔗 [Mongoose Aggregation](https://mongoosejs.com/docs/api/aggregate.html)
- 🔗 [Model.aggregate()](https://mongoosejs.com/docs/api/model.html#Model.aggregate())

---

## Indexing & Performance

### MongoDB Indexing
- 🔗 [Indexing Documentation](https://docs.mongodb.com/manual/indexes)
- 🔗 [Index Types](https://docs.mongodb.com/manual/indexes/#index-types)
- 🔗 [Single Field Indexes](https://docs.mongodb.com/manual/core/index-single)
- 🔗 [Compound Indexes](https://docs.mongodb.com/manual/core/index-compound)
- 🔗 [Text Indexes](https://docs.mongodb.com/manual/core/index-text)
- 🔗 [Geospatial Indexes](https://docs.mongodb.com/manual/geospatial-queries)
- 🔗 [TTL Indexes](https://docs.mongodb.com/manual/core/index-ttl)

### Index Management
- 🔗 [Create Index](https://docs.mongodb.com/manual/reference/method/db.collection.createIndex)
- 🔗 [Drop Index](https://docs.mongodb.com/manual/reference/method/db.collection.dropIndex)
- 🔗 [List Indexes](https://docs.mongodb.com/manual/reference/method/db.collection.getIndexes)

### Query Analysis
- 🔗 [Explain Output Documentation](https://docs.mongodb.com/manual/reference/explain-results)
- 🔗 [explain() Method](https://docs.mongodb.com/manual/reference/method/db.collection.explain)
- 🔗 [executionStats](https://docs.mongodb.com/manual/reference/explain-results/#executionStats)

### Performance Tips
- 🔗 [MongoDB Performance Tuning](https://docs.mongodb.com/manual/administration/analyzing-mongodb-performance)
- 🔗 [Write Performance Optimization](https://docs.mongodb.com/manual/core/bulk-write-operations)
- 🔗 [Query Optimization](https://docs.mongodb.com/manual/core/query-optimization)

### MongoDB Profiler
- 🔗 [Database Profiler](https://docs.mongodb.com/manual/tutorial/manage-the-database-profiler)
- 🔗 [Profile Levels](https://docs.mongodb.com/manual/reference/command/profile)

---

## Backup & Recovery

### MongoDB Backup Methods
- 🔗 [Backup Methods](https://docs.mongodb.com/manual/core/backups)
- 🔗 [mongodump Tool](https://docs.mongodb.com/manual/reference/program/mongodump)
- 🔗 [mongorestore Tool](https://docs.mongodb.com/manual/reference/program/mongorestore)

### File System Snapshots
- 🔗 [Filesystem Snapshots](https://docs.mongodb.com/manual/core/backup-methods/#filesystem-snapshots)
- 🔗 [Journaling](https://docs.mongodb.com/manual/core/journaling)

### Point-in-Time Recovery
- 🔗 [Point-in-Time Recovery](https://docs.mongodb.com/manual/core/backups/#point-in-time-recovery)
- 🔗 [Oplog](https://docs.mongodb.com/manual/core/replica-set-oplog)

### Atlas Backup
- 🔗 [Atlas Backup Configuration](https://docs.atlas.mongodb.com/backup)

---

## Data Validation

### MongoDB Schema Validation
- 🔗 [Schema Validation](https://docs.mongodb.com/manual/core/schema-validation)
- 🔗 [JSON Schema](https://docs.mongodb.com/manual/reference/operator/query/jsonSchema)
- 🔗 [Validation Rules](https://docs.mongodb.com/manual/reference/operator/query/jsonSchema/#additional-properties)

### Mongoose Validation
- 🔗 [Mongoose Validation](https://mongoosejs.com/docs/validation.html)
- 🔗 [Built-in Validators](https://mongoosejs.com/docs/validation.html#built-in-validators)
- 🔗 [Custom Validators](https://mongoosejs.com/docs/validation.html#custom-validators)
- 🔗 [Async Validators](https://mongoosejs.com/docs/validation.html#async-custom-validators)

### Data Integrity
- 🔗 [Transactions](https://docs.mongodb.com/manual/core/transactions)
- 🔗 [Replica Set Transactions](https://docs.mongodb.com/manual/core/transactions-sharded-clusters)

---

## Database Tools

### MongoDB Compass
- 🔗 [MongoDB Compass Documentation](https://docs.mongodb.com/compass/current)
- 🔗 [Compass Download](https://www.mongodb.com/products/tools/compass)
- 🔗 [Compass Query Features](https://docs.mongodb.com/compass/current/query-bar)

### MongoDB Shell (mongosh)
- 🔗 [MongoDB Shell Documentation](https://docs.mongodb.com/mongodb-shell)
- 🔗 [mongosh Reference](https://docs.mongodb.com/mongodb-shell/reference)

### MongoDB Atlas UI
- 🔗 [Atlas UI Documentation](https://docs.atlas.mongodb.com/mongo-explorer)

### DBeaver MongoDB Support
- 🔗 [DBeaver Documentation](https://dbeaver.io/docs)
- 🔗 [MongoDB Support in DBeaver](https://dbeaver.com/2020/08/07/mongodb-support-in-dbeaver-community-edition)

### NoSQL Booster
- 🔗 [NoSQL Booster Documentation](https://www.nosqlbooster.com/documentation)

---

## Best Practices

### Schema Design Patterns
- 🔗 [Schema Design](https://docs.mongodb.com/manual/core/data-model-design)
- 🔗 [Data Modeling Intro](https://docs.mongodb.com/manual/core/data-models)
- 🔗 [Embedded vs Referenced](https://docs.mongodb.com/manual/core/data-model-design/#embedded-data-models)
- 🔗 [One-to-Many Relationships](https://docs.mongodb.com/manual/tutorial/model-one-to-many-relationships)
- 🔗 [Hierarchical Data](https://docs.mongodb.com/manual/tutorial/model-tree-structures)

### Anti-Patterns
- 🔗 [Data Modeling Considerations](https://docs.mongodb.com/manual/core/data-model-design/#considerations)
- 🔗 [Unbounded Arrays](https://docs.mongodb.com/manual/core/data-model-design/#unbounded-arrays)
- 🔗 [16MB Document Limit](https://docs.mongodb.com/manual/reference/limits)

### Optimization Strategies
- 🔗 [Optimization Best Practices](https://docs.mongodb.com/manual/administration/analyzing-mongodb-performance)
- 🔗 [Bulk Write Operations](https://docs.mongodb.com/manual/core/bulk-write-operations)
- 🔗 [Denormalization](https://docs.mongodb.com/manual/core/data-model-design/#denormalization)

### Security Best Practices
- 🔗 [MongoDB Security](https://docs.mongodb.com/manual/security)
- 🔗 [Authentication](https://docs.mongodb.com/manual/core/authentication)
- 🔗 [Authorization (RBAC)](https://docs.mongodb.com/manual/core/authorization)
- 🔗 [Encryption at Rest](https://docs.mongodb.com/manual/core/security-encryption-at-rest)
- 🔗 [Encryption in Transit](https://docs.mongodb.com/manual/core/security-transport-encryption)

### Monitoring & Management
- 🔗 [Monitoring MongoDB](https://docs.mongodb.com/manual/administration/monitoring)
- 🔗 [Database Commands](https://docs.mongodb.com/manual/reference/command)
- 🔗 [Server Status](https://docs.mongodb.com/manual/reference/command/serverStatus)
- 🔗 [OpLog Monitoring](https://docs.mongodb.com/manual/core/replica-set-oplog)

---

## Common Use Cases

### Time Series Data
- 🔗 [Time Series Collections](https://docs.mongodb.com/manual/core/timeseries-collections)
- 🔗 [Time Series Data Model](https://docs.mongodb.com/manual/core/timeseries/timeseries-data-model)

### Change Streams
- 🔗 [Change Streams Documentation](https://docs.mongodb.com/manual/changeStreams)
- 🔗 [Change Stream Examples](https://docs.mongodb.com/manual/reference/change-events)

### Full-Text Search
- 🔗 [Text Search Operators](https://docs.mongodb.com/manual/reference/operator/query/text)
- 🔗 [Text Index](https://docs.mongodb.com/manual/reference/operator/query/text)
- 🔗 [Atlas Full-Text Search](https://docs.atlas.mongodb.com/atlas-search)

### Geospatial Queries
- 🔗 [Geospatial Queries](https://docs.mongodb.com/manual/geospatial-queries)
- 🔗 [2dsphere Index](https://docs.mongodb.com/manual/core/2dsphere)

---

## Learning Resources

### MongoDB Courses
- 🎓 [MongoDB University Free Courses](https://university.mongodb.com/courses)
- 🎓 [M001: MongoDB Basics](https://university.mongodb.com/courses/M001/about)
- 🎓 [M220J: MongoDB for Java Developers](https://university.mongodb.com/courses/M220J/about)
- 🎓 [M220N: MongoDB for Node.js Developers](https://university.mongodb.com/courses/M220N/about)

### Video Tutorials
- 🎥 [MongoDB Official YouTube](https://www.youtube.com/@MongoDB)
- 🎥 [MongoDB Tutorial Videos](https://www.youtube.com/results?search_query=mongodb+tutorial)

---

## Last Updated

**Date**: June 2024  
**Maintained By**: Bookflix & Chill Team

---

**Back to**: [References Index](./README.md)
