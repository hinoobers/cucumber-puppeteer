Feature: Liitmis funktsioon

  Scenario: Kasutaja saab kasutada liitmis funktsiooni kalkulaatoril
    Given Kasutaja avab kalkulaatorilehe 
    When Kasutaja sisestab kehtiva liitmistehte
    And Vajutab = Nuppu
    Then Kasutaja peaks nägema liitmistehte vastust
