from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

energia = 5
while True:
    que = input("jugar o menjar: ")
    if que == "menjar":
        energia = energia + 3
        robot.imatge("heart")
    elif energia > 0:
        energia = energia - 1
        robot.imatge("happy")
        robot.esquerra(500, 40)
        robot.dreta(500, 40)
    else:
        robot.imatge("asleep")
