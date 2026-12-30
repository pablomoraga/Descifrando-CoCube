from cocube_taller import *

robot = Robot("QCQ")        # les lletres del teu robot

robot.pantalla(BLAU)
robot.ordre("[tft:circle]", 75, 95, 34, BLANC)
robot.ordre("[tft:circle]", 165, 95, 34, BLANC)
robot.ordre("[tft:circle]", 82, 100, 14, NEGRE)
robot.ordre("[tft:circle]", 158, 100, 14, NEGRE)
robot.ordre("[tft:rect]", 70, 165, 100, 22, VERMELL)
