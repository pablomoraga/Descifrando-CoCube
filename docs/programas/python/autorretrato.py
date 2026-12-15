from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

robot.pantalla(AZUL)
robot.orden("[tft:circle]", 75, 95, 34, BLANCO)
robot.orden("[tft:circle]", 165, 95, 34, BLANCO)
robot.orden("[tft:circle]", 82, 100, 14, NEGRO)
robot.orden("[tft:circle]", 158, 100, 14, NEGRO)
robot.orden("[tft:rect]", 70, 165, 100, 22, ROJO)
