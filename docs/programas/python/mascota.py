from cocube_taller import *

robot = Robot("QCQ")        # las letras de tu robot

energia = 5
while True:
    que = input("jugar o comer: ")
    if que == "comer":
        energia = energia + 3
        robot.imagen("heart")
    elif energia > 0:
        energia = energia - 1
        robot.imagen("happy")
        robot.izquierda(500, 40)
        robot.derecha(500, 40)
    else:
        robot.imagen("asleep")
