-- MySQL dump 10.13  Distrib 8.0.19, for Win64 (x86_64)
--
-- Host: localhost    Database: medismart_db
-- ------------------------------------------------------
-- Server version	5.5.5-10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `activities`
--

DROP TABLE IF EXISTS `activities`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `activities` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `description` varchar(255) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `type` varchar(255) DEFAULT NULL,
  `patient_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKnqt5g6pyb9q8wwptpmcw1fxo9` (`patient_id`),
  CONSTRAINT `FKnqt5g6pyb9q8wwptpmcw1fxo9` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `activities`
--

LOCK TABLES `activities` WRITE;
/*!40000 ALTER TABLE `activities` DISABLE KEYS */;
INSERT INTO `activities` VALUES (1,'Morning walk for 30 minutes','Morning Exercise','PHYSICAL',1),(2,'Consultation with Dr. Anis','Doctor Appointment','MEDICAL',1),(3,'Water intake goal achieved','Hydration','HEALTH',1),(4,'Morning walk for 30 minutes','Morning Exercise','PHYSICAL',1),(5,'Consultation with Dr. Anis','Doctor Appointment','MEDICAL',1),(6,'Water intake goal achieved','Hydration','HEALTH',1),(7,'Morning walk for 30 minutes','Morning Exercise','PHYSICAL',1),(8,'Consultation with Dr. Anis','Doctor Appointment','MEDICAL',1),(9,'Water intake goal achieved','Hydration','HEALTH',1),(10,'Morning exercise for 30min','Exercise','PHYSICAL',1),(11,'Morning walk','Exercise','PHYSICAL',1);
/*!40000 ALTER TABLE `activities` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `appointments`
--

DROP TABLE IF EXISTS `appointments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `appointments` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `appointment_date` datetime(6) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `doctor_id` bigint(20) DEFAULT NULL,
  `patient_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKmujeo4tymoo98cmf7uj3vsv76` (`doctor_id`),
  KEY `FK8exap5wmg8kmb1g1rx3by21yt` (`patient_id`),
  CONSTRAINT `FK8exap5wmg8kmb1g1rx3by21yt` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`),
  CONSTRAINT `FKmujeo4tymoo98cmf7uj3vsv76` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=33 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `appointments`
--

LOCK TABLES `appointments` WRITE;
/*!40000 ALTER TABLE `appointments` DISABLE KEYS */;
INSERT INTO `appointments` VALUES (1,NULL,NULL,NULL,NULL),(2,'2026-05-20 10:30:00.000000','CONFIRMED',1,1),(3,'2026-05-20 10:30:00.000000','CONFIRMED',1,1),(4,'2026-05-20 10:30:00.000000','CONFIRMED',1,1),(5,'2026-05-20 10:30:00.000000','CONFIRMED',1,1),(6,'2026-05-20 10:30:00.000000','CONFIRMED',1,1),(7,'2026-05-20 10:30:00.000000','CONFIRMED',1,1),(8,'2026-05-20 10:30:00.000000','CONFIRMED',1,1),(9,'2026-05-20 10:30:00.000000','CONFIRMED',1,1),(10,'2026-05-20 10:30:00.000000','CONFIRMED',1,1),(11,'2026-05-20 10:00:00.000000',NULL,1,2),(12,'2026-05-20 10:00:00.000000',NULL,1,2),(13,'2026-05-20 10:00:00.000000',NULL,1,2),(14,'2026-05-20 10:00:00.000000',NULL,1,2),(15,'2026-05-20 10:00:00.000000',NULL,1,2),(16,'2026-05-20 10:00:00.000000',NULL,1,2),(17,'2026-05-20 10:00:00.000000',NULL,1,2),(18,'2026-05-20 10:00:00.000000',NULL,1,2),(19,'2026-05-20 10:00:00.000000',NULL,1,2),(20,'2026-05-20 10:00:00.000000',NULL,1,2),(21,'2026-05-20 10:00:00.000000',NULL,1,2),(22,'2026-05-20 10:00:00.000000',NULL,2,2),(23,'2026-05-20 10:00:00.000000',NULL,2,2),(24,'2026-05-20 10:00:00.000000',NULL,1,1),(25,'2026-05-20 10:00:00.000000',NULL,2,2),(26,'2026-05-20 10:00:00.000000',NULL,1,1),(27,'2026-05-20 10:00:00.000000',NULL,1,1),(28,'2026-05-20 10:00:00.000000',NULL,1,1),(29,'2026-06-15 09:30:00.000000','CONFIRMED',4,4),(30,'2026-06-16 14:00:00.000000','CANCELLED',5,5),(31,'2026-06-17 11:00:00.000000','CONFIRMED',1,4),(32,'2026-06-18 10:30:00.000000','PENDING',2,5);
/*!40000 ALTER TABLE `appointments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `chat_messages`
--

DROP TABLE IF EXISTS `chat_messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `chat_messages` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `message` text NOT NULL,
  `sender` varchar(255) NOT NULL,
  `timestamp` datetime(6) DEFAULT NULL,
  `patient_id` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK6btln0rw31spraybs35jnoinx` (`patient_id`),
  CONSTRAINT `FK6btln0rw31spraybs35jnoinx` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `chat_messages`
--

LOCK TABLES `chat_messages` WRITE;
/*!40000 ALTER TABLE `chat_messages` DISABLE KEYS */;
/*!40000 ALTER TABLE `chat_messages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `doctors`
--

DROP TABLE IF EXISTS `doctors`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `doctors` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `first_name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `specialty` varchar(255) DEFAULT NULL,
  `user_id` bigint(20) DEFAULT NULL,
  `clinic` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKt1f6cueqyjwx5ghew9ar1exe3` (`user_id`),
  CONSTRAINT `FKe9pf5qtxxkdyrwibaevo9frtk` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `doctors`
--

LOCK TABLES `doctors` WRITE;
/*!40000 ALTER TABLE `doctors` DISABLE KEYS */;
INSERT INTO `doctors` VALUES (1,'Ahmed','Bennani','Cardiologue',2,NULL,NULL,'approved'),(2,'Amine','Tazi','Généraliste',3,NULL,NULL,NULL),(3,'Leila','Mansouri','Ophtalmologue',4,NULL,NULL,NULL),(4,'Fatima','Zahra','PÚdiatre',7,'Clinique Enfants SantÚ','dr.fatima@medismart.com','approved'),(5,'Youssef','El Ghali','Dermatologue',8,'Derma Center','dr.youssef@medismart.com','approved');
/*!40000 ALTER TABLE `doctors` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `inbox_messages`
--

DROP TABLE IF EXISTS `inbox_messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `inbox_messages` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `is_read` bit(1) NOT NULL,
  `last_message` varchar(255) DEFAULT NULL,
  `sender_initials` varchar(255) DEFAULT NULL,
  `sender_name` varchar(255) DEFAULT NULL,
  `time_ago` varchar(255) DEFAULT NULL,
  `patient_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK8jpsp0s7rr6c8p1emjd5y97ip` (`patient_id`),
  CONSTRAINT `FK8jpsp0s7rr6c8p1emjd5y97ip` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `inbox_messages`
--

LOCK TABLES `inbox_messages` WRITE;
/*!40000 ALTER TABLE `inbox_messages` DISABLE KEYS */;
INSERT INTO `inbox_messages` VALUES (1,_binary '\0','Your results are ready',NULL,'Lab Center','2 hours ago',1);
/*!40000 ALTER TABLE `inbox_messages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `medical_records`
--

DROP TABLE IF EXISTS `medical_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `medical_records` (
  `id` bigint(20) NOT NULL,
  `date` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `patient_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `medical_records`
--

LOCK TABLES `medical_records` WRITE;
/*!40000 ALTER TABLE `medical_records` DISABLE KEYS */;
INSERT INTO `medical_records` VALUES (1,'2026-05-10','Consultation Générale',1),(2,'2026-05-12','Analyse de Sang - Cholesterol',1),(3,'2026-05-15','Radio des poumons',1),(4,'2026-05-18','Rapport Cardiologie',1);
/*!40000 ALTER TABLE `medical_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `medications`
--

DROP TABLE IF EXISTS `medications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `medications` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `dosage` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `timing` varchar(255) DEFAULT NULL,
  `patient_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKc2gnonyv0fynih7tkrre0m46x` (`patient_id`),
  CONSTRAINT `FKc2gnonyv0fynih7tkrre0m46x` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `medications`
--

LOCK TABLES `medications` WRITE;
/*!40000 ALTER TABLE `medications` DISABLE KEYS */;
INSERT INTO `medications` VALUES (1,'500mg','Vitamin C','Morning',1);
/*!40000 ALTER TABLE `medications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notifications` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `icon` varchar(255) DEFAULT NULL,
  `is_read` bit(1) NOT NULL,
  `message` varchar(255) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `patient_id` bigint(20) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKsxbhag07yf88eve8uuor8tll1` (`patient_id`),
  CONSTRAINT `FKsxbhag07yf88eve8uuor8tll1` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notifications`
--

LOCK TABLES `notifications` WRITE;
/*!40000 ALTER TABLE `notifications` DISABLE KEYS */;
INSERT INTO `notifications` VALUES (1,NULL,_binary '\0','Don’t forget your appointment tomorrow',NULL,1),(2,NULL,_binary '\0','Reminder: Take your Vitamin D3',NULL,1),(3,NULL,_binary '\0','Your sleep quality improved by 10%',NULL,1),(4,NULL,_binary '\0','New message in your inbox',NULL,1),(5,NULL,_binary '\0','Time for your Vitamin D',NULL,1),(6,NULL,_binary '\0','New message in your inbox',NULL,1),(7,NULL,_binary '\0','Time for your Vitamin D',NULL,1),(8,NULL,_binary '\0','New message in your inbox',NULL,1),(9,NULL,_binary '\0','Time for your Vitamin D',NULL,1),(10,NULL,_binary '\0','New message in your inbox',NULL,1),(11,NULL,_binary '\0','Time for your Vitamin D',NULL,1),(12,NULL,_binary '\0','New message in your inbox',NULL,1),(13,NULL,_binary '\0','Time for your Vitamin D',NULL,1),(14,NULL,_binary '\0','You have a new message in your inbox','New Message',1);
/*!40000 ALTER TABLE `notifications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `patients`
--

DROP TABLE IF EXISTS `patients`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `patients` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `blood_group` varchar(255) DEFAULT NULL,
  `first_name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `user_id` bigint(20) DEFAULT NULL,
  `date_of_birth` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `gender` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK9tbsl3fmey0eofbm2xj69v4qs` (`user_id`),
  CONSTRAINT `FKuwca24wcd1tg6pjex8lmc0y7` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `patients`
--

LOCK TABLES `patients` WRITE;
/*!40000 ALTER TABLE `patients` DISABLE KEYS */;
INSERT INTO `patients` VALUES (1,'O+','Nadia','Smart','0600112233',1,NULL,NULL,NULL),(2,'B+','Amine','Haddad','0611223344',5,NULL,NULL,NULL),(3,'AB-','Sara','Alami','0677889900',6,NULL,NULL,NULL),(4,'A+','Hana','Bennani','0612345678',9,NULL,'hana.patient@medismart.com','Female'),(5,'O-','Omar','Idrissi','0698765432',10,NULL,'omar.patient@medismart.com','Male');
/*!40000 ALTER TABLE `patients` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sleep_records`
--

DROP TABLE IF EXISTS `sleep_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sleep_records` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `bedtime` time DEFAULT NULL,
  `duration` double NOT NULL,
  `record_date` date DEFAULT NULL,
  `wake_up_time` time DEFAULT NULL,
  `patient_id` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKsi6er4su2p71ynmw6jsa21xdb` (`patient_id`),
  CONSTRAINT `FKsi6er4su2p71ynmw6jsa21xdb` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sleep_records`
--

LOCK TABLES `sleep_records` WRITE;
/*!40000 ALTER TABLE `sleep_records` DISABLE KEYS */;
INSERT INTO `sleep_records` VALUES (2,NULL,7,NULL,NULL,1),(3,NULL,9,NULL,NULL,1),(4,NULL,8,NULL,NULL,1);
/*!40000 ALTER TABLE `sleep_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK6dotkott2kjsp8vw4d0m25fb7` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'nadia.test@gmail.com','password123','PATIENT'),(2,'dr.ahmed@medismart.com','doctor123','DOCTOR'),(3,'dr.amine@medismart.com','amine2026','DOCTOR'),(4,'dr.leila@medismart.com','leila2026','DOCTOR'),(5,'amine.patient@gmail.com','patient5','PATIENT'),(6,'sara.dev@gmail.com','sara2026','PATIENT'),(7,'dr.fatima@medismart.com','fatima2026','DOCTOR'),(8,'dr.youssef@medismart.com','youssef2026','DOCTOR'),(9,'hana.patient@medismart.com','hana2026','PATIENT'),(10,'omar.patient@medismart.com','omar2026','PATIENT'),(11,'admin@medismart.io','admin2026','ADMIN');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'medismart_db'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-06-11 13:13:38
