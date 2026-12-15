from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

robot.orden("CoCube rotate to target", 146, 140, 30)
input("Intro para despegar")
robot.ruedas(45, 45)
input("¡Intro para aterrizar!")
robot.frena()
x, y, angulo = robot.donde()
puntos = max(0, 100 - 2 * (abs(x - 146) + abs(y - 140)))
robot.pantalla(NEGRO)
robot.texto(puntos, tam=12)
