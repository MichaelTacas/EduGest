CREATE DATABASE  IF NOT EXISTS `edugest` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `edugest`;
-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: edugest
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `asignacion_curso`
--

DROP TABLE IF EXISTS `asignacion_curso`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `asignacion_curso` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `curso_id` bigint NOT NULL,
  `docente_id` bigint NOT NULL,
  `seccion_id` bigint NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKmd4sdia4tc9fhecx4m4e891o1` (`docente_id`,`curso_id`,`seccion_id`),
  KEY `FKd4wjfwbxvj775j16ph3tj2tb5` (`curso_id`),
  KEY `FKe83ytliflkatt6pa9k730raif` (`seccion_id`),
  CONSTRAINT `FK92h1mh5yxv82ehw4uus4coo6a` FOREIGN KEY (`docente_id`) REFERENCES `usuario` (`id`),
  CONSTRAINT `FKd4wjfwbxvj775j16ph3tj2tb5` FOREIGN KEY (`curso_id`) REFERENCES `curso` (`id`),
  CONSTRAINT `FKe83ytliflkatt6pa9k730raif` FOREIGN KEY (`seccion_id`) REFERENCES `seccion` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `asignacion_curso`
--

LOCK TABLES `asignacion_curso` WRITE;
/*!40000 ALTER TABLE `asignacion_curso` DISABLE KEYS */;
INSERT INTO `asignacion_curso` VALUES (1,1,6,1,1),(2,2,4,3,1),(3,1,4,3,0);
/*!40000 ALTER TABLE `asignacion_curso` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `curso`
--

DROP TABLE IF EXISTS `curso`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `curso` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `descripcion` varchar(255) DEFAULT NULL,
  `nombre` varchar(255) NOT NULL,
  `profesor_id` bigint DEFAULT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `curso`
--

LOCK TABLES `curso` WRITE;
/*!40000 ALTER TABLE `curso` DISABLE KEYS */;
INSERT INTO `curso` VALUES (1,'Desarrollo de aplicaciones web con Angular y TypeScript.','Desarrollo de Interfaces 3',NULL,0),(2,'Aplicación de patrones de diseño y principios SOLID.','Patrones de Diseño de Software',NULL,1),(3,'Desarrollo de servicios REST, lógica de negocio y arquitectura por capas.','Desarrollo de los Componentes del Negocio',NULL,1);
/*!40000 ALTER TABLE `curso` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `matricula`
--

DROP TABLE IF EXISTS `matricula`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `matricula` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `curso_id` bigint DEFAULT NULL,
  `estudiante_id` bigint DEFAULT NULL,
  `nota` double DEFAULT NULL,
  `fecha_matricula` date NOT NULL,
  `asignacion_id` bigint NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKinuh0rvx6ldcbqntn0rito0wo` (`curso_id`,`estudiante_id`),
  UNIQUE KEY `UKjydqmr6kxk22d1uq9x2buq9fy` (`estudiante_id`,`asignacion_id`),
  KEY `FKfr49obq3jc1ba5wafrsatok1h` (`asignacion_id`),
  CONSTRAINT `FKfr49obq3jc1ba5wafrsatok1h` FOREIGN KEY (`asignacion_id`) REFERENCES `asignacion_curso` (`id`),
  CONSTRAINT `FKosbhq8d3glrqe3ehus4qwjv2g` FOREIGN KEY (`estudiante_id`) REFERENCES `usuario` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `matricula`
--

LOCK TABLES `matricula` WRITE;
/*!40000 ALTER TABLE `matricula` DISABLE KEYS */;
INSERT INTO `matricula` VALUES (1,NULL,3,NULL,'2026-11-26',1,1);
/*!40000 ALTER TABLE `matricula` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `nota_curso`
--

DROP TABLE IF EXISTS `nota_curso`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `nota_curso` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `numero` int NOT NULL,
  `valor` decimal(4,2) NOT NULL,
  `matricula_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKdditn3hd219nvped2ayoxl2ti` (`matricula_id`,`numero`),
  CONSTRAINT `FKm2o0fanwg386g6i4b11jb0wn9` FOREIGN KEY (`matricula_id`) REFERENCES `matricula` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `nota_curso`
--

LOCK TABLES `nota_curso` WRITE;
/*!40000 ALTER TABLE `nota_curso` DISABLE KEYS */;
INSERT INTO `nota_curso` VALUES (10,1,15.00,1),(11,2,18.00,1);
/*!40000 ALTER TABLE `nota_curso` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `seccion`
--

DROP TABLE IF EXISTS `seccion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `seccion` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `descripcion` varchar(255) DEFAULT NULL,
  `nombre` varchar(255) NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `seccion`
--

LOCK TABLES `seccion` WRITE;
/*!40000 ALTER TABLE `seccion` DISABLE KEYS */;
INSERT INTO `seccion` VALUES (1,'Desarrollo de Sistemas - Tercer ciclo - Turno mañana','DS-301',1),(2,'Desarrollo de Sistemas - Turno noche','DS-302',1),(3,'Desarrollo de Sistemas - Tercer ciclo - Turno tarde - Aula 203','DS-303',1);
/*!40000 ALTER TABLE `seccion` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuario`
--

DROP TABLE IF EXISTS `usuario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuario` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `nombre` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `rol` enum('ADMIN','ESTUDIANTE','PROFESOR') NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK5171l57faosmj8myawaucatdw` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuario`
--

LOCK TABLES `usuario` WRITE;
/*!40000 ALTER TABLE `usuario` DISABLE KEYS */;
INSERT INTO `usuario` VALUES (1,'admin@edugest.test','ADMIN','$2a$10$x34QBkJS2Hl7A.JUHX0aAeTtFvEYsU.qVaKOD/Z74rnCV7eTMf38m','ADMIN',1),(2,'profesor@edugest.test','PROFESOR','$2a$10$gaLB2X8xsBFjImsQEMmL8e4x6ZB.UGfwWlCdo6HlgC87BHQgMq7bu','PROFESOR',1),(3,'estudiante@edugest.test','ESTUDIANTE','$2a$10$MnzmkC.uup9n1p5NnMKAHeH00W/ufD.S8hL3M3u696ZYHaBlurGbS','ESTUDIANTE',1),(4,'carlos@edugest.test','Carlos Mendoza','$2a$10$K1qtHr3H4c7PwNM0vOXp8uLHQGNGZwEj9qTy8hWReY7hpmLmT5yWu','PROFESOR',1),(6,'diego@edugest.test','Diego Ramírez López','$2a$10$jE.R0Y1pcC7Ni0HX.nr8SewMdduv5I/5/8g4F1foQw1RPzDngmWO.','PROFESOR',1);
/*!40000 ALTER TABLE `usuario` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-27 22:10:40
