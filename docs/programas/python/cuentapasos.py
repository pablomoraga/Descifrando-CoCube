from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

puntos = 0
while True:
    input("Intro para sumar un punto")
    puntos = puntos + 1
    robot.pantalla(MORADO)
    robot.texto(puntos, 70, tam=13)
    if puntos % 10 == 0:
        robot.nota(84, 250)
