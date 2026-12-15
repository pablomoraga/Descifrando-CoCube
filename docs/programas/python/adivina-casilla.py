from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

while True:
    input("¿Qué X y qué Y crees que son? Intro para verlo ")
    x, y, angulo = robot.donde()
    robot.pantalla(NEGRO)
    robot.texto(f"X {x}", 50, AMARILLO, 7)
    robot.texto(f"Y {y}", 140, VERDE, 7)
